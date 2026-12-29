package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.NamedDomainObjectProvider
import org.gradle.api.Project
import org.gradle.api.artifacts.Configuration
import org.gradle.api.artifacts.component.ModuleComponentIdentifier
import org.gradle.api.artifacts.component.ProjectComponentIdentifier
import org.gradle.api.artifacts.result.ResolvedArtifactResult
import org.gradle.api.artifacts.result.ResolvedComponentResult
import org.gradle.api.attributes.LibraryElements
import org.gradle.api.provider.Provider
//endregion

/** The configuration that holds what a consumer compiles against through the module. */
internal const val KOTLIN_FLOOR_CLASSPATH = "kotlinFloorClasspath"

/** The configuration that holds what a consumer's tests compile against through the module's test fixtures. */
internal const val KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH = "kotlinFloorTestFixturesClasspath"

/**
 * Registers [KOTLIN_FLOOR_CLASSPATH]: the module's `api` dependencies, and its `compileOnlyApi` dependencies where
 * `java-library` is applied, resolved as its own compile class path is, to jars. It is for a module with the Kotlin JVM
 * plugin, and is called once.
 *
 * @throws org.gradle.api.InvalidUserDataException when the configuration exists.
 */
internal fun Project.registerConsumerClassPath() {
    val registered = registerClassPath(KOTLIN_FLOOR_CLASSPATH, "api dependencies", "compileClasspath")
    registered.configure { classPath -> classPath.extendsFrom(configurations.getByName("api")) }
    pluginManager.withPlugin("java-library") {
        registered.configure { classPath -> classPath.extendsFrom(configurations.getByName("compileOnlyApi")) }
    }
}

/**
 * Registers [KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH]: the `testFixturesApi` and `testFixturesCompileOnlyApi` dependencies
 * of the module, the module itself among them, resolved as the compile class path of its test fixtures is, to jars. It
 * is for a module with `java-test-fixtures`, and is called once.
 *
 * @throws org.gradle.api.InvalidUserDataException when the configuration exists.
 */
internal fun Project.registerTestFixturesClassPath() {
    registerClassPath(KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH, "test fixtures", "testFixturesCompileClasspath")
        .configure { classPath ->
            listOf("testFixturesApi", "testFixturesCompileOnlyApi").map(configurations::getByName)
                .forEach { classPath.extendsFrom(it) }
        }
}

// A consumer's class path, without dependencies yet: resolved as the module's own class path of the name `like` is, to
// jars.
private fun Project.registerClassPath(
    name: String,
    through: String,
    like: String,
): NamedDomainObjectProvider<Configuration> = configurations.register(name) { classPath ->
    classPath.isCanBeConsumed = false
    classPath.description = "What a consumer compiles against through this module's $through, as " +
        "$VERIFY_KOTLIN_FLOOR reads it."
    // Lazily: a copy made here would read the attributes before the plugins and the script have set them all, in a
    // build that realizes every configuration at once.
    classPath.attributes.addAllLater(configurations.getByName(like).attributes)
    classPath.attributes.attribute(
        LibraryElements.LIBRARY_ELEMENTS_ATTRIBUTE,
        objects.named(LibraryElements::class.java, LibraryElements.JAR),
    )
}

/**
 * What a consumer gets on a class path through the module, to compile against or to run with, resolved only when a
 * value of it is asked for, while the thread that asks waits. A dependency that cannot be resolved fails the build in
 * Gradle's own words.
 *
 * @param configuration the configuration to resolve.
 */
internal class ConsumerClassPath(configuration: Provider<Configuration>) {
    /**
     * The artifacts of module and project components, in the order of the class path. A file that belongs to neither,
     * such as Gradle's own API, is in no consumer's metadata and is left out.
     */
    // flatMap, here and below: it keeps the tasks that build the jars of the build's other modules.
    val artifacts: Provider<Set<ResolvedArtifactResult>> = configuration.flatMap {
        it.incoming.artifactView { view ->
            view.componentFilter { id -> id is ModuleComponentIdentifier || id is ProjectComponentIdentifier }
        }.artifacts.resolvedArtifacts
    }

    /** The root of the resolved graph. */
    val root: Provider<ResolvedComponentResult> = configuration.flatMap { it.incoming.resolutionResult.rootComponent }
}
