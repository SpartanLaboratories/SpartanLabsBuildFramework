package com.spartanlabs.build.publishing

//region 2. Intended Function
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

/**
 * Registers [KOTLIN_FLOOR_CLASSPATH]: the module's `api` dependencies, and its `compileOnlyApi` dependencies where
 * `java-library` is applied, resolved as its own compile class path is, to jars. It is for a module with the Kotlin JVM
 * plugin, and is called once.
 *
 * @throws org.gradle.api.InvalidUserDataException when the configuration exists.
 */
internal fun Project.registerConsumerClassPath() {
    val registered = configurations.register(KOTLIN_FLOOR_CLASSPATH) { classPath ->
        classPath.isCanBeConsumed = false
        classPath.description = "What a consumer compiles against through this module's api dependencies, as " +
            "$VERIFY_KOTLIN_FLOOR reads it."
        classPath.extendsFrom(configurations.getByName("api"))
        // Lazily: a copy made here would read the attributes before the plugins and the script have set them all, in a
        // build that realizes every configuration at once.
        classPath.attributes.addAllLater(configurations.getByName("compileClasspath").attributes)
        classPath.attributes.attribute(
            LibraryElements.LIBRARY_ELEMENTS_ATTRIBUTE,
            objects.named(LibraryElements::class.java, LibraryElements.JAR),
        )
    }
    pluginManager.withPlugin("java-library") {
        registered.configure { classPath -> classPath.extendsFrom(configurations.getByName("compileOnlyApi")) }
    }
}

/**
 * What a consumer compiles against, resolved only when a value of it is asked for, while the thread that asks waits. A
 * dependency that cannot be resolved fails the build in Gradle's own words.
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
