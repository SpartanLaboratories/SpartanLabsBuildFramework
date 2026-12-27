package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.tasks.VerificationException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

// What the tasks of the published-output checks share: the text of their failures and their reports.

/** The most findings a check's failure lists; it counts the rest. */
internal const val MAX_LISTED = 20

/**
 * The failure of a check that found something.
 *
 * @param heading the failure's first line.
 * @param findings the findings, one a line; at most [MAX_LISTED] are listed, and the rest are counted.
 * @param hint a last line that says how to fix the findings; none by default.
 * @return the exception, whose message is the heading, the findings and the hint.
 */
internal fun verificationFailure(heading: String, findings: List<String>, hint: String? = null): VerificationException =
    VerificationException(
        buildString {
            append(heading)
            findings.take(MAX_LISTED).forEach { append("\n  - ").append(it) }
            if (findings.size > MAX_LISTED) append("\n  ... and ${findings.size - MAX_LISTED} more")
            hint?.let { append("\n").append(it) }
        },
    )

/**
 * The value of a scan of a file that a task reads.
 *
 * @param path the task's path, which the failure names.
 * @param file the file the scan read.
 * @param hint a last line that says what to do about a file the scan cannot read; none by default.
 * @return the value.
 * @throws GradleException naming the task and the file, with the scan's exception as its cause, when the scan failed.
 */
internal fun <T> Result<T>.orUnreadable(path: String, file: File, hint: String? = null): T =
    getOrElse { failure ->
        val lastLine = hint?.let { "\n$it" }.orEmpty()
        throw GradleException("$path: cannot read $file: ${failure.message}$lastLine", failure)
    }

/**
 * Writes a check's report, the line that says what it checked, and makes its folder.
 *
 * @param report the report's file.
 * @param line what the check checked, without a line break.
 * @throws java.io.IOException when the file cannot be written.
 */
internal fun writeReport(report: File, line: String) {
    report.parentFile.mkdirs()
    report.writeText(line + "\n")
}

/**
 * The name a check's report goes by in the log: its folder and its file name, such as
 * `java-floor/verifyJavaFloor.txt`, and no path of the machine.
 *
 * @param report the report's file.
 * @return the name.
 */
internal fun reportName(report: File): String = report.parentFile?.let { "${it.name}/${report.name}" } ?: report.name

/**
 * Deletes the report of a check's last run, so that a failing run leaves none behind.
 *
 * @param report the report's file.
 */
internal fun clearReport(report: File) {
    report.delete()
}

/**
 * A count and its noun, such as `1 class` and `3 classes`.
 *
 * @param count the count.
 * @param noun the noun in the singular, whose last word is made plural.
 * @return the count and the noun, in the plural unless the count is 1.
 */
// In order: one stays singular; a noun ending in s, x, ch or sh takes es; one ending in a consonant and y takes ies in
// place of the y; any other takes s.
internal fun counted(count: Int, noun: String): String = when {
    count == 1 -> "1 $noun"
    noun.endsWith("s") || noun.endsWith("x") || noun.endsWith("ch") || noun.endsWith("sh") -> "$count ${noun}es"
    noun.endsWith("y") && noun.dropLast(1).lastOrNull()?.let { it !in "aeiou" } == true ->
        "$count ${noun.dropLast(1)}ies"
    else -> "$count ${noun}s"
}
