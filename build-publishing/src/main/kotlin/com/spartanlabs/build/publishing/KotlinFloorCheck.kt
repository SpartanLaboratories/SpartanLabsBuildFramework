package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.artifacts.result.ResolvedArtifactResult
import org.gradle.api.file.FileSystemLocation
import org.gradle.api.provider.Property
import org.gradle.api.provider.Provider
import org.gradle.api.tasks.TaskProvider
import org.gradle.language.base.plugins.LifecycleBasePlugin
//endregion

/**
 * Registers the Kotlin-floor check on a module's outputs. It is skipped in a module that publishes no jar and while the
 * setting is unset, and then builds and resolves none of its inputs. The setting is not read here.
 *
 * @param floor the setting `spartanBuild.kotlinFloor`.
 * @param outputs the module's published outputs.
 * @param publishesJar whether the module's kind publishes a jar.
 * @return the task, which the caller joins to `check`.
 */
internal fun Project.registerKotlinFloor(
    floor: Property<String>,
    outputs: PublishedOutputs,
    publishesJar: Provider<Boolean>,
): TaskProvider<VerifyKotlinFloor> {
    // Whether the setting is set, and not whether it is valid: the task's own action refuses a value that is not.
    val on = publishesJar.zip(floor.map { true }.orElse(false)) { jar, set -> jar && set }
    val jars = elementsWhen(on, outputs.jar)
    val moduleMetadata = elementsWhen(on, outputs.moduleMetadata)
    val noArtifacts = objects.setProperty(ResolvedArtifactResult::class.java).empty()
    val artifacts = on.flatMap { if (it) outputs.consumerClasspath.artifacts else noArtifacts }
    val noGraph = objects.property(ConsumerGraph::class.java)
    val graph = on.flatMap { if (it) outputs.consumerClasspath.root.map(::consumerGraph) else noGraph }
    return tasks.register(VERIFY_KOTLIN_FLOOR, VerifyKotlinFloor::class.java) { task ->
        task.group = LifecycleBasePlugin.VERIFICATION_GROUP
        task.description = "Checks that the module's classes, and what its consumers compile against, hold to " +
            "spartanBuild.kotlinFloor."
        task.kotlinFloor.set(floor)
        task.jars.from(jars)
        task.moduleMetadata.from(moduleMetadata)
        // Both from the one set, so that each file has the name of its own component.
        task.dependencies.set(artifacts.map { all -> all.map { it.file } })
        task.dependencyNames.set(artifacts.map { all -> all.map { it.id.componentIdentifier.displayName } })
        task.graph.set(graph)
        task.report.set(layout.buildDirectory.file("reports/kotlin-floor/$VERIFY_KOTLIN_FLOOR.txt"))
        task.onlyIf(PUBLISHES_A_JAR) { publishesJar.get() }
        task.onlyIf("spartanBuild.kotlinFloor is set") { floor.isPresent }
    }
}

/**
 * What an input of a check holds while a switch is on.
 *
 * @param on the switch; it is read when the input is.
 * @param files the files, in any form [Project.files] takes.
 * @return a provider of the files, or of none while [on] holds false. It keeps the tasks that build them.
 */
// flatMap, and the elements of a collection on both sides: with map a switch from a value source would lose the tasks
// that build the files, and an empty file property on the side that is off would fail the build.
internal fun Project.elementsWhen(on: Provider<Boolean>, files: Any): Provider<Set<FileSystemLocation>> {
    val all = objects.fileCollection().from(files)
    val none = objects.fileCollection()
    return on.flatMap { if (it) all.elements else none.elements }
}
