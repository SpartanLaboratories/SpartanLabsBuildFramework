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
 *
 * It marks each settings type. A block that hands a script another type, such as Gradle's `MavenPom`, marks it where it
 * names it, as in `Action<in @SpartanBuildDsl MavenPom>`, so that the settings of the outer blocks are out of reach
 * there too.
 */
@DslMarker
@MustBeDocumented
@Retention(AnnotationRetention.BINARY)
@Target(AnnotationTarget.CLASS, AnnotationTarget.TYPE)
public annotation class SpartanBuildDsl
