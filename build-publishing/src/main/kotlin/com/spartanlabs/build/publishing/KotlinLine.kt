package com.spartanlabs.build.publishing

/**
 * A Kotlin version's major and minor number, which is all a compiler compares.
 *
 * @property major the major number.
 * @property minor the minor number.
 */
internal data class KotlinLine(val major: Int, val minor: Int) : Comparable<KotlinLine> {
    override fun compareTo(other: KotlinLine): Int = compareValuesBy(this, other, KotlinLine::major, KotlinLine::minor)

    /** The line as a Kotlin language version is written, such as `2.3`. */
    override fun toString(): String = "$major.$minor"

    companion object {
        /**
         * The line of a version that starts with two whole numbers, such as `2.3`, `2.3.0-RC` or `2.3.+`.
         *
         * @param version the version.
         * @return the line; `null` for any other version, a range included.
         */
        fun of(version: String): KotlinLine? {
            val parts = version.split('.')
            val major = wholeNumber(parts.first())
            val minor = parts.getOrNull(1)?.let(::wholeNumber)
            return if (major != null && minor != null) KotlinLine(major, minor) else null
        }

        // The digits are looked at first: toIntOrNull also reads a sign and the digits of other scripts.
        private fun wholeNumber(part: String): Int? = part.takeIf { it.all { char -> char in '0'..'9' } }?.toIntOrNull()
    }
}
