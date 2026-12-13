package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

/**
 * One of the organization's seven named test sets (R-12).
 *
 * @property id the set's package segment, and the stem of its task's name.
 * @property description the set's name in full, as its task's description has it.
 */
internal enum class TestSet(val id: String, val description: String) {
    /** Local development gating / pre-commit validation. */
    GATING("gating", "Local development gating / pre-commit validation tests."),

    /** Isolated component behaviour / business logic. */
    COMPONENT("component", "Isolated component behaviour / business-logic tests."),

    /** Integration and external interfaces. */
    INTEGRATION("integration", "Integration and external-interface tests."),

    /** Deterministic logic, input to output. */
    DETERMINISTIC("deterministic", "Deterministic input-to-output tests."),

    /** End-to-end system integration. */
    E2E("e2e", "End-to-end system integration tests."),

    /** Non-functional validation. */
    NONFUNCTIONAL("nonfunctional", "Non-functional validation tests."),

    /** User acceptance / exploratory evaluation. */
    UAT("uat", "User-acceptance and exploratory evaluation (manual; mostly disabled)."),
    ;

    /** The set's task name: `gatingTest` … `uatTest`. */
    val taskName: String get() = "${id}Test"

    /**
     * The test filter that selects the set: `<root>.<id>.*`, or `<root>.<id>.<suffix>.*`.
     *
     * @param root the package above every set's.
     * @param suffix the package between the set's and the library's own, or null for none.
     * @return the pattern, or a failure holding an [InvalidUserDataException] that names the setting whose value is no
     *   package name.
     */
    fun packagePattern(root: String, suffix: String?): Result<String> {
        val invalid = listOfNotNull("packageRoot" to root, suffix?.let { "packageSuffix" to it })
            .firstOrNull { (_, value) -> !PACKAGE_NAME.matches(value) }
        return if (invalid == null) {
            Result.success(listOfNotNull(root, id, suffix, "*").joinToString("."))
        } else {
            Result.failure(
                InvalidUserDataException(
                    "spartanBuild.testSets.${invalid.first} is not a package name: '${invalid.second}'. It takes " +
                        "names separated by single dots, such as 'com.example.testing'.",
                ),
            )
        }
    }

    private companion object {
        // A stray dot, a blank or a wildcard would make a pattern that selects nothing, and the task of an empty set
        // passes, so each segment has to be a Java identifier.
        //language=RegExp
        const val SEGMENT = """\p{javaJavaIdentifierStart}\p{javaJavaIdentifierPart}*"""

        //language=RegExp
        val PACKAGE_NAME = Regex("""$SEGMENT(\.$SEGMENT)*""")
    }
}
