package com.spartanlabs.buildlogic

//region 2. Intended Function
import javax.inject.Inject
import org.gradle.api.InvalidUserDataException
import org.gradle.api.provider.Provider
import org.gradle.api.tasks.SourceSet
import org.gradle.api.tasks.TaskContainer
import org.gradle.api.tasks.testing.Test
import org.gradle.kotlin.dsl.named
import org.gradle.kotlin.dsl.register
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import org.gradle.api.logging.Logger
//endregion

/**
 * The `testSets` extension of `buildframework.test-sets`: a module declares the test sets it has, and each declared set
 * gets its task.
 *
 * ```kotlin
 * import com.spartanlabs.buildlogic.TestSet
 *
 * testSets { declare(TestSet.COMPONENT, TestSet.INTEGRATION) }
 * ```
 *
 * One instance per project, configured on the project's configuration thread.
 *
 * @param tasks the module's tasks, where the set tasks are registered and the kind's test task is configured.
 * @param testSources the test source set of the module's kind, set by `buildframework.test-sets` once the kind's plugin
 *   is applied: `test` for a module with `java`, `jvmTest` for a Kotlin Multiplatform module. Every set task runs its
 *   classes, and its test task, of the same name, carries the selection.
 * @param logger the logger the declarations are reported to.
 * @param projectPath the path of the project this extension belongs to, such as `:build-base`; the declarations' log
 *   lines name it.
 */
abstract class TestSetsExtension @Inject constructor(
    private val tasks: TaskContainer,
    private val testSources: Provider<SourceSet>,
    private val logger: Logger,
    private val projectPath: String,
) {
    private val declaredSets: MutableSet<TestSet> = linkedSetOf()

    /** The sets declared so far, in declaration order, as a read-only copy. */
    val declared: Set<TestSet> get() = declaredSets.toSet()

    /**
     * Declares [sets] and registers each one's task at once: a [Test] task named [TestSet.taskName] in the
     * `verification` group, on the JUnit Platform, over the classes and runtime classpath of the kind's test source
     * set, selecting [TestSet.packagePattern] and failing when no test matches.
     *
     * For each declared set that starts no nested build, the kind's test task (`test`, or `jvmTest` on a Kotlin
     * Multiplatform module) also selects the set's package and fails when no test matches; it never selects a set that
     * starts nested builds. The set tasks are not added to `check`.
     *
     * A set declared before, or twice in this call, is found before any task is registered, so that failure registers
     * nothing; a module without test sources is found next, and registers nothing either. A set whose task name another
     * plugin already registered fails with Gradle's own [InvalidUserDataException] when its task is registered.
     *
     * @param sets the sets to declare; none of them declared before, and none twice in this call.
     * @throws InvalidUserDataException if a set was declared before or appears twice in [sets], naming the set; if the
     *   module has no test sources, because no plugin of a kind was applied before the declaration, naming the project;
     *   or, from Gradle, if another plugin already registered a task under a set's task name.
     */
    fun declare(vararg sets: TestSet) {
        val seen = mutableSetOf<TestSet>()
        sets.forEach { set ->
            if (set in declaredSets || !seen.add(set)) {
                throw InvalidUserDataException("Test set '${set.id}' is declared more than once.")
            }
        }
        val testSourceSet = testSources.orNull
            ?: throw InvalidUserDataException(
                "$projectPath has no test sources: apply the convention of its kind before it declares its test sets.",
            )
        sets.forEach { set ->
            tasks.register<Test>(set.taskName) {
                group = "verification"
                description = set.taskDescription
                testClassesDirs = testSourceSet.output.classesDirs
                classpath = testSourceSet.runtimeClasspath
                useJUnitPlatform()
                filter {
                    includeTestsMatching(set.packagePattern)
                    isFailOnNoMatchingTests = true
                }
            }
            declaredSets += set
            logger.info("buildframework: declared test set {} in {}", set.id, projectPath)
        }
        val selected = selectedByTest(sets.toSet())
        if (selected.isNotEmpty()) {
            tasks.named<Test>(testSourceSet.name).configure {
                filter {
                    selected.forEach { includeTestsMatching(it) }
                    isFailOnNoMatchingTests = true
                }
            }
        }
    }
}
