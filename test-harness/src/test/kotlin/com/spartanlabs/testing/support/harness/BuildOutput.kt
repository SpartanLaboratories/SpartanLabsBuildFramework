package com.spartanlabs.testing.support.harness

/**
 * The reports of configuration-cache problems in this text, a build's output: Gradle prints `1 problem was found` for
 * one and `<n> problems were found` for more, followed by what the build did with the cache.
 *
 * @return each report's opening words, in the output's order, as a read-only list; empty when the output has none.
 */
internal fun String.configurationCacheProblems(): List<String> = PROBLEMS_FOUND.findAll(this).map { it.value }.toList()

//language=RegExp
private val PROBLEMS_FOUND = Regex("""\d+ problems? (was|were) found""")
