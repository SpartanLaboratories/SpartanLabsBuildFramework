package com.spartanlabs.build

/**
 * Marks what a plugin built on the base plugin calls and no library's build script needs: the target seam
 * ([registerTestSetTasks] and [addTestDependencies]), [kotlinFloorRelease] and [SpartanBuildFramework].
 *
 * What carries it is Experimental: it may change in a minor release. A caller opts in with
 * `@OptIn(ExperimentalSpartanBuildApi::class)`; without it the call does not compile. The annotation itself stays when
 * nothing carries it any more, so an opt-in keeps compiling.
 */
@RequiresOptIn(
    message = "Only plugins built on the base plugin call this. It is experimental: it may change in a minor release.",
    level = RequiresOptIn.Level.ERROR,
)
@MustBeDocumented
@Retention(AnnotationRetention.BINARY)
@Target(
    AnnotationTarget.CLASS,
    AnnotationTarget.CONSTRUCTOR,
    AnnotationTarget.FUNCTION,
    AnnotationTarget.PROPERTY,
    AnnotationTarget.TYPEALIAS,
)
public annotation class ExperimentalSpartanBuildApi
