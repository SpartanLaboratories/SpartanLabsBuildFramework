package com.spartanlabs.build

/**
 * The DSL marker of the settings blocks under `spartanBuild`: inside a nested block, a script that names a setting of
 * an outer block without saying so does not compile.
 *
 * ```kotlin
 * spartanBuild {
 *     testSets { javaFloor = 17 } // does not compile: javaFloor is a setting of the outer block
 * }
 * ```
 */
@DslMarker
@MustBeDocumented
@Retention(AnnotationRetention.BINARY)
@Target(AnnotationTarget.CLASS)
public annotation class SpartanBuildDsl
