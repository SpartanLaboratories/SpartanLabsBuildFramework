package com.spartanlabs.testing.support.build

/**
 * The Kotlin string literal for [value], quotes included, as a generated build script writes it: `\`, `"` and `$` are
 * escaped (`\\`, `\"`, `\$`), so no template is opened, and a line feed, a carriage return and a tab are written `\n`,
 * `\r` and `\t`. Pure, and defined for every string.
 *
 * @param value the text the literal stands for.
 * @return the literal, on one line.
 */
internal fun kotlinString(value: String): String =
    buildString(value.length + 2) {
        append('"')
        value.forEach { character ->
            when (character) {
                '\\' -> append("\\\\")
                '"' -> append("\\\"")
                '$' -> append("\\$")
                '\n' -> append("\\n")
                '\r' -> append("\\r")
                '\t' -> append("\\t")
                else -> append(character)
            }
        }
        append('"')
    }
