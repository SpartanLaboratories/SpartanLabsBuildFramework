package com.spartanlabs.buildlogic

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.tasks.testing.Test
//endregion

/**
 * Names the test sets this module has, on top of the framework's JVM library plugin. That plugin registers a task for
 * each of the organization's sets, lets one without tests pass, and leaves `test` to run them all. A set named here
 * fails when it selects no test. `test` then runs those of the named sets that start no nested build
 * ([selectedByTest]), and is skipped when every named set starts nested builds. A set not named keeps its task, which
 * passes without a test.
 *
 * Called once in a module, after the plugin. A set named twice counts once. Logs the sets at info.
 *
 * @param first the first set, so a call names at least one.
 * @param others the module's other sets.
 * @throws org.gradle.api.UnknownTaskException if the task of a named set is not registered: the plugin is not applied
 *   yet, or names the task otherwise.
 */
fun Project.declareTestSets(first: TestSet, vararg others: TestSet) {
    val declared = setOf(first, *others)
    declared.forEach { set -> tasks.named(set.taskName, Test::class.java) { filter.isFailOnNoMatchingTests = true } }
    tasks.named("test", Test::class.java) {
        filter { selectedByTest(declared).forEach(::includeTestsMatching) }
        // With no pattern in its filter `test` would run every class, those that start nested builds included.
        onlyIf("a gating, component or deterministic test set is declared") { (it as Test).filter.includePatterns.isNotEmpty() }
    }
    logger.info("buildframework: test sets {} declared in {}", declared.map { it.id }, path)
}
