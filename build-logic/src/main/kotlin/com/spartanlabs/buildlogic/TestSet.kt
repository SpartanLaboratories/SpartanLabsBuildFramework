package com.spartanlabs.buildlogic

/**
 * One of the organization's test sets, as a module's build selects it.
 *
 * A module's tests of a set live under the package `com.spartanlabs.testing.<id>`, so the set's task selects them by
 * that package. The six sets that run under Gradle are here; `uat`, the human or AI assessment, has no task and is
 * absent.
 *
 * @property id the package segment and task-name stem, for example `gating`.
 * @property description the set's name in full, for example `Deterministic input-to-output tests`.
 * @property startsNestedBuilds whether the set's tests start nested Gradle builds; those sets run on their own tasks,
 *   off `check`, and never under `test`.
 */
enum class TestSet(val id: String, val description: String, val startsNestedBuilds: Boolean) {
    /** Local development gating / pre-commit validation. */
    GATING("gating", "Local development gating / pre-commit validation tests", startsNestedBuilds = false),

    /** Isolated component behaviour / business logic. */
    COMPONENT("component", "Isolated component behaviour / business-logic tests", startsNestedBuilds = false),

    /** Integration and external interfaces. */
    INTEGRATION("integration", "Integration and external-interface tests", startsNestedBuilds = true),

    /** Deterministic logic, input to output. */
    DETERMINISTIC("deterministic", "Deterministic input-to-output tests", startsNestedBuilds = false),

    /** End-to-end system integration. */
    E2E("e2e", "End-to-end system integration tests", startsNestedBuilds = true),

    /** Non-functional validation. */
    NONFUNCTIONAL("nonfunctional", "Non-functional validation tests", startsNestedBuilds = true),
    ;

    /** The set's task name: `gatingTest` … `nonfunctionalTest`. */
    val taskName: String get() = "${id}Test"

    /** The test filter that selects the set: `com.spartanlabs.testing.<id>.*`. */
    val packagePattern: String get() = "${RepositoryBuild.TEST_PACKAGE_ROOT}.$id.*"

    /** The set's [description] followed by a full stop, used as the task description. */
    val taskDescription: String get() = "$description."

    /** The test sets' shared values. */
    companion object {
        /** The task names of the sets that start nested builds: `integrationTest`, `e2eTest` and `nonfunctionalTest`. */
        val nestedBuildTaskNames: Set<String> = entries.filter { it.startsNestedBuilds }.map { it.taskName }.toSet()
    }
}

/**
 * The package patterns `test` selects for a module that declared [declared]: those of the declared sets that start no
 * nested build, in [TestSet] order, whatever order the sets were declared in.
 *
 * @param declared the sets the module declared.
 * @return the patterns, as a read-only list; empty when no gating, component or deterministic set is declared.
 */
fun selectedByTest(declared: Set<TestSet>): List<String> =
    TestSet.entries.filter { it in declared && !it.startsNestedBuilds }.map { it.packagePattern }
