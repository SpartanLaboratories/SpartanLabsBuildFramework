package com.spartanlabs.buildlogic

//region 2. Intended Function
import javax.inject.Inject
import org.gradle.api.InvalidUserDataException
import org.gradle.api.tasks.SourceSetContainer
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
 * @param tasks the module's tasks, where the set tasks are registered and `test` is configured.
 * @param sourceSets the module's source sets; every set task runs the `test` source set's classes.
 * @param logger the logger the declarations are reported to.
 * @param projectPath the path of the project this extension belongs to, such as `:build-base`; the declarations' log
 *   lines name it.
 */
abstract class TestSetsExtension @Inject constructor(
    private val tasks: TaskContainer,
    private val sourceSets: SourceSetContainer,
    private val logger: Logger,
    private val projectPath: String,
) {
    private val declaredSets: MutableSet<TestSet> = linkedSetOf()

    /** The sets declared so far, in declaration order, as a read-only copy. */
    val declared: Set<TestSet> get() = declaredSets.toSet()

    /**
     * Declares [sets] and registers each one's task at once: a [Test] task named [TestSet.taskName] in the
     * `verification` group, on the JUnit Platform, over the `test` source set's classes and runtime classpath, selecting
     * [TestSet.packagePattern] and failing when no test matches.
     *
     * For each declared set that starts no nested build, `test` also selects the set's package and fails when no test
     * matches; `test` never selects a set that starts nested builds. The set tasks are not added to `check`.
     *
     * A set declared before, or twice in this call, is found before any task is registered, so that failure registers
     * nothing. A set whose task name another plugin already registered fails with Gradle's own
     * [InvalidUserDataException] when its task is registered.
     *
     * @param sets the sets to declare; none of them declared before, and none twice in this call.
     * @throws InvalidUserDataException if a set was declared before or appears twice in [sets], naming the set; or,
     *   from Gradle, if another plugin already registered a task under a set's task name.
     */
    fun declare(vararg sets: TestSet) {
        val seen = mutableSetOf<TestSet>()
        sets.forEach { set ->
            if (set in declaredSets || !seen.add(set)) {
                throw InvalidUserDataException("Test set '${set.id}' is declared more than once.")
            }
        }
        val testSourceSet = sourceSets.getByName("test")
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
            tasks.named<Test>("test").configure {
                filter {
                    selected.forEach { includeTestsMatching(it) }
                    isFailOnNoMatchingTests = true
                }
            }
        }
    }
}
